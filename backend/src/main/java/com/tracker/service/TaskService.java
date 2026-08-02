package com.tracker.service;

import com.tracker.dto.TaskRequestDto;
import com.tracker.dto.TaskResponseDto;
import com.tracker.entity.Priority;
import com.tracker.entity.TaskStatus;

import java.util.List;

public interface TaskService {

    TaskResponseDto createTask(TaskRequestDto taskRequestDto);

    TaskResponseDto getTaskById(Long id);

    List<TaskResponseDto> getAllTasks();

    List<TaskResponseDto> getTasksByStatus(TaskStatus status);

    List<TaskResponseDto> getTasksByPriority(Priority priority);

    List<TaskResponseDto> getTasksByAssignee(Long userId);

    TaskResponseDto updateTask(Long id, TaskRequestDto taskRequestDto);

    TaskResponseDto updateTaskStatus(Long id, TaskStatus status);

    TaskResponseDto assignTask(Long taskId, Long userId);

    void deleteTask(Long id);
}
