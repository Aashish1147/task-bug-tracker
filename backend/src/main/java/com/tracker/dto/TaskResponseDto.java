package com.tracker.dto;

import com.tracker.entity.Priority;
import com.tracker.entity.TaskStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class TaskResponseDto {

    private Long id;
    private String title;
    private String description;
    private Priority priority;
    private TaskStatus status;
    private UserDto assignedTo;
    private LocalDateTime createdDate;
    private LocalDateTime updatedDate;

    public TaskResponseDto() {}

    public TaskResponseDto(Long id, String title, String description, Priority priority, TaskStatus status, UserDto assignedTo, LocalDateTime createdDate, LocalDateTime updatedDate) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.priority = priority;
        this.status = status;
        this.assignedTo = assignedTo;
        this.createdDate = createdDate;
        this.updatedDate = updatedDate;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public Priority getPriority() { return priority; }
    public void setPriority(Priority priority) { this.priority = priority; }
    public TaskStatus getStatus() { return status; }
    public void setStatus(TaskStatus status) { this.status = status; }
    public UserDto getAssignedTo() { return assignedTo; }
    public void setAssignedTo(UserDto assignedTo) { this.assignedTo = assignedTo; }
    public LocalDateTime getCreatedDate() { return createdDate; }
    public void setCreatedDate(LocalDateTime createdDate) { this.createdDate = createdDate; }
    public LocalDateTime getUpdatedDate() { return updatedDate; }
    public void setUpdatedDate(LocalDateTime updatedDate) { this.updatedDate = updatedDate; }

    public static TaskResponseDtoBuilder builder() {
        return new TaskResponseDtoBuilder();
    }

    public static class TaskResponseDtoBuilder {
        private Long id;
        private String title;
        private String description;
        private Priority priority;
        private TaskStatus status;
        private UserDto assignedTo;
        private LocalDateTime createdDate;
        private LocalDateTime updatedDate;

        public TaskResponseDtoBuilder id(Long id) { this.id = id; return this; }
        public TaskResponseDtoBuilder title(String title) { this.title = title; return this; }
        public TaskResponseDtoBuilder description(String description) { this.description = description; return this; }
        public TaskResponseDtoBuilder priority(Priority priority) { this.priority = priority; return this; }
        public TaskResponseDtoBuilder status(TaskStatus status) { this.status = status; return this; }
        public TaskResponseDtoBuilder assignedTo(UserDto assignedTo) { this.assignedTo = assignedTo; return this; }
        public TaskResponseDtoBuilder createdDate(LocalDateTime createdDate) { this.createdDate = createdDate; return this; }
        public TaskResponseDtoBuilder updatedDate(LocalDateTime updatedDate) { this.updatedDate = updatedDate; return this; }

        public TaskResponseDto build() {
            return new TaskResponseDto(id, title, description, priority, status, assignedTo, createdDate, updatedDate);
        }
    }
}
