package com.tracker.service;

import com.tracker.dto.TaskRequestDto;
import com.tracker.dto.TaskResponseDto;
import com.tracker.dto.UserDto;
import com.tracker.entity.Priority;
import com.tracker.entity.Task;
import com.tracker.entity.TaskStatus;
import com.tracker.entity.User;
import com.tracker.exception.ResourceNotFoundException;
import com.tracker.repository.TaskRepository;
import com.tracker.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Slf4j
@Service
@RequiredArgsConstructor
@Transactional
public class TaskServiceImpl implements TaskService {

    private static final Logger log = LoggerFactory.getLogger(TaskServiceImpl.class);

    private final TaskRepository taskRepository;
    private final UserRepository userRepository;

    public TaskServiceImpl(TaskRepository taskRepository, UserRepository userRepository) {
        this.taskRepository = taskRepository;
        this.userRepository = userRepository;
    }

    @Override
    public TaskResponseDto createTask(TaskRequestDto dto) {
        log.info("Auditing Action: Creating task/bug with title: '{}'", dto.getTitle());

        User assignee = null;
        if (dto.getAssignedToId() != null) {
            assignee = userRepository.findById(dto.getAssignedToId())
                    .orElseThrow(() -> new ResourceNotFoundException("Assignee user not found with id: " + dto.getAssignedToId()));
        }

        Task task = Task.builder()
                .title(dto.getTitle())
                .description(dto.getDescription())
                .priority(dto.getPriority() != null ? dto.getPriority() : Priority.MEDIUM)
                .status(dto.getStatus() != null ? dto.getStatus() : TaskStatus.TODO)
                .assignedTo(assignee)
                .build();

        Task savedTask = taskRepository.save(task);
        log.info("Auditing Action: Successfully created Task ID: {}", savedTask.getId());
        return mapToDto(savedTask);
    }

    @Override
    @Transactional(readOnly = true)
    public TaskResponseDto getTaskById(Long id) {
        log.debug("Fetching task by ID: {}", id);
        Task task = taskRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Task not found with id: " + id));
        return mapToDto(task);
    }

    @Override
    @Transactional(readOnly = true)
    public List<TaskResponseDto> getAllTasks() {
        log.debug("Fetching all tasks/bugs");
        return taskRepository.findAll().stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public List<TaskResponseDto> getTasksByStatus(TaskStatus status) {
        log.debug("Fetching tasks by status: {}", status);
        return taskRepository.findByStatus(status).stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public List<TaskResponseDto> getTasksByPriority(Priority priority) {
        log.debug("Fetching tasks by priority: {}", priority);
        return taskRepository.findByPriority(priority).stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public List<TaskResponseDto> getTasksByAssignee(Long userId) {
        log.debug("Fetching tasks assigned to user ID: {}", userId);
        return taskRepository.findByAssignedToId(userId).stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    @Override
    public TaskResponseDto updateTask(Long id, TaskRequestDto dto) {
        log.info("Auditing Action: Updating Task ID: {}", id);

        Task task = taskRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Task not found with id: " + id));

        User assignee = null;
        if (dto.getAssignedToId() != null) {
            assignee = userRepository.findById(dto.getAssignedToId())
                    .orElseThrow(() -> new ResourceNotFoundException("Assignee user not found with id: " + dto.getAssignedToId()));
        }

        task.setTitle(dto.getTitle());
        task.setDescription(dto.getDescription());
        if (dto.getPriority() != null) {
            task.setPriority(dto.getPriority());
        }
        if (dto.getStatus() != null) {
            task.setStatus(dto.getStatus());
        }
        task.setAssignedTo(assignee);

        Task updatedTask = taskRepository.save(task);
        log.info("Auditing Action: Task ID {} updated successfully", id);
        return mapToDto(updatedTask);
    }

    @Override
    public TaskResponseDto updateTaskStatus(Long id, TaskStatus newStatus) {
        log.info("Auditing Action: Transitioning Task ID {} status to {}", id, newStatus);

        Task task = taskRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Task not found with id: " + id));

        task.setStatus(newStatus);
        Task updatedTask = taskRepository.save(task);
        log.info("Auditing Action: Task ID {} status changed to {}", id, newStatus);
        return mapToDto(updatedTask);
    }

    @Override
    public TaskResponseDto assignTask(Long taskId, Long userId) {
        log.info("Auditing Action: Reassigning Task ID {} to User ID {}", taskId, userId);

        Task task = taskRepository.findById(taskId)
                .orElseThrow(() -> new ResourceNotFoundException("Task not found with id: " + taskId));

        User user = null;
        if (userId != null) {
            user = userRepository.findById(userId)
                    .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + userId));
        }

        task.setAssignedTo(user);
        Task updatedTask = taskRepository.save(task);
        log.info("Auditing Action: Task ID {} assigned to user: {}", taskId, user != null ? user.getUsername() : "Unassigned");
        return mapToDto(updatedTask);
    }

    @Override
    public void deleteTask(Long id) {
        log.info("Auditing Action: Deleting Task ID: {}", id);
        Task task = taskRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Task not found with id: " + id));
        taskRepository.delete(task);
        log.info("Auditing Action: Task ID {} deleted successfully", id);
    }

    private TaskResponseDto mapToDto(Task task) {
        UserDto assigneeDto = null;
        if (task.getAssignedTo() != null) {
            User u = task.getAssignedTo();
            assigneeDto = UserDto.builder()
                    .id(u.getId())
                    .username(u.getUsername())
                    .email(u.getEmail())
                    .role(u.getRole())
                    .build();
        }

        return TaskResponseDto.builder()
                .id(task.getId())
                .title(task.getTitle())
                .description(task.getDescription())
                .priority(task.getPriority())
                .status(task.getStatus())
                .assignedTo(assigneeDto)
                .createdDate(task.getCreatedDate())
                .updatedDate(task.getUpdatedDate())
                .build();
    }
}
