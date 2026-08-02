package com.tracker.service;

import com.tracker.dto.TaskRequestDto;
import com.tracker.dto.TaskResponseDto;
import com.tracker.entity.Priority;
import com.tracker.entity.Role;
import com.tracker.entity.Task;
import com.tracker.entity.TaskStatus;
import com.tracker.entity.User;
import com.tracker.exception.ResourceNotFoundException;
import com.tracker.repository.TaskRepository;
import com.tracker.repository.UserRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class TaskServiceImplTest {

    @Mock
    private TaskRepository taskRepository;

    @Mock
    private UserRepository userRepository;

    @InjectMocks
    private TaskServiceImpl taskService;

    private User sampleUser;
    private Task sampleTask;
    private TaskRequestDto sampleRequestDto;

    @BeforeEach
    void setUp() {
        sampleUser = User.builder()
                .id(1L)
                .username("qa_lead")
                .email("qa@company.com")
                .role(Role.QA)
                .build();

        sampleTask = Task.builder()
                .id(10L)
                .title("Fix NullPointerException in Auth Service")
                .description("Occurs when payload has empty JWT header")
                .priority(Priority.HIGH)
                .status(TaskStatus.TODO)
                .assignedTo(sampleUser)
                .createdDate(LocalDateTime.now())
                .updatedDate(LocalDateTime.now())
                .build();

        sampleRequestDto = TaskRequestDto.builder()
                .title("Fix NullPointerException in Auth Service")
                .description("Occurs when payload has empty JWT header")
                .priority(Priority.HIGH)
                .status(TaskStatus.TODO)
                .assignedToId(1L)
                .build();
    }

    @Test
    @DisplayName("createTask - Success with Assignee")
    void createTask_Success_WithAssignee() {
        when(userRepository.findById(1L)).thenReturn(Optional.of(sampleUser));
        when(taskRepository.save(any(Task.class))).thenReturn(sampleTask);

        TaskResponseDto response = taskService.createTask(sampleRequestDto);

        assertNotNull(response);
        assertEquals(10L, response.getId());
        assertEquals("Fix NullPointerException in Auth Service", response.getTitle());
        assertEquals(Priority.HIGH, response.getPriority());
        assertEquals(TaskStatus.TODO, response.getStatus());
        assertNotNull(response.getAssignedTo());
        assertEquals("qa_lead", response.getAssignedTo().getUsername());
    }

    @Test
    @DisplayName("createTask - Assignee Not Found Throws Exception")
    void createTask_AssigneeNotFound_ThrowsException() {
        when(userRepository.findById(1L)).thenReturn(Optional.empty());

        assertThrows(ResourceNotFoundException.class, () -> taskService.createTask(sampleRequestDto));
    }

    @Test
    @DisplayName("getTaskById - Success")
    void getTaskById_Success() {
        when(taskRepository.findById(10L)).thenReturn(Optional.of(sampleTask));

        TaskResponseDto response = taskService.getTaskById(10L);

        assertNotNull(response);
        assertEquals(10L, response.getId());
    }

    @Test
    @DisplayName("getTaskById - Not Found Throws Exception")
    void getTaskById_NotFound_ThrowsException() {
        when(taskRepository.findById(99L)).thenReturn(Optional.empty());

        assertThrows(ResourceNotFoundException.class, () -> taskService.getTaskById(99L));
    }

    @Test
    @DisplayName("getTasksByStatus - Returns List")
    void getTasksByStatus_ReturnsList() {
        when(taskRepository.findByStatus(TaskStatus.TODO)).thenReturn(List.of(sampleTask));

        List<TaskResponseDto> list = taskService.getTasksByStatus(TaskStatus.TODO);

        assertEquals(1, list.size());
        assertEquals(TaskStatus.TODO, list.get(0).getStatus());
    }

    @Test
    @DisplayName("getTasksByPriority - Returns List")
    void getTasksByPriority_ReturnsList() {
        when(taskRepository.findByPriority(Priority.HIGH)).thenReturn(List.of(sampleTask));

        List<TaskResponseDto> list = taskService.getTasksByPriority(Priority.HIGH);

        assertEquals(1, list.size());
        assertEquals(Priority.HIGH, list.get(0).getPriority());
    }

    @Test
    @DisplayName("updateTaskStatus - State Transition Success")
    void updateTaskStatus_Success() {
        when(taskRepository.findById(10L)).thenReturn(Optional.of(sampleTask));
        when(taskRepository.save(any(Task.class))).thenAnswer(invocation -> invocation.getArgument(0));

        TaskResponseDto updated = taskService.updateTaskStatus(10L, TaskStatus.IN_PROGRESS);

        assertNotNull(updated);
        assertEquals(TaskStatus.IN_PROGRESS, updated.getStatus());
        verify(taskRepository, times(1)).save(any(Task.class));
    }

    @Test
    @DisplayName("assignTask - Reassign Success")
    void assignTask_Success() {
        User devUser = User.builder().id(2L).username("dev_user").role(Role.DEVELOPER).build();
        when(taskRepository.findById(10L)).thenReturn(Optional.of(sampleTask));
        when(userRepository.findById(2L)).thenReturn(Optional.of(devUser));
        when(taskRepository.save(any(Task.class))).thenAnswer(invocation -> invocation.getArgument(0));

        TaskResponseDto updated = taskService.assignTask(10L, 2L);

        assertNotNull(updated.getAssignedTo());
        assertEquals("dev_user", updated.getAssignedTo().getUsername());
    }

    @Test
    @DisplayName("deleteTask - Success")
    void deleteTask_Success() {
        when(taskRepository.findById(10L)).thenReturn(Optional.of(sampleTask));
        doNothing().when(taskRepository).delete(sampleTask);

        assertDoesNotThrow(() -> taskService.deleteTask(10L));
        verify(taskRepository, times(1)).delete(sampleTask);
    }
}
