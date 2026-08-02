package com.tracker.dto;

import com.tracker.entity.Priority;
import com.tracker.entity.TaskStatus;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class TaskRequestDto {

    @NotBlank(message = "Title is required")
    @Size(min = 3, max = 100, message = "Title must be between 3 and 100 characters")
    private String title;

    @Size(max = 1000, message = "Description cannot exceed 1000 characters")
    private String description;

    @NotNull(message = "Priority is required")
    private Priority priority;

    @NotNull(message = "Status is required")
    private TaskStatus status;

    private Long assignedToId;

    public TaskRequestDto() {}

    public TaskRequestDto(String title, String description, Priority priority, TaskStatus status, Long assignedToId) {
        this.title = title;
        this.description = description;
        this.priority = priority;
        this.status = status;
        this.assignedToId = assignedToId;
    }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public Priority getPriority() { return priority; }
    public void setPriority(Priority priority) { this.priority = priority; }
    public TaskStatus getStatus() { return status; }
    public void setStatus(TaskStatus status) { this.status = status; }
    public Long getAssignedToId() { return assignedToId; }
    public void setAssignedToId(Long assignedToId) { this.assignedToId = assignedToId; }

    public static TaskRequestDtoBuilder builder() {
        return new TaskRequestDtoBuilder();
    }

    public static class TaskRequestDtoBuilder {
        private String title;
        private String description;
        private Priority priority;
        private TaskStatus status;
        private Long assignedToId;

        public TaskRequestDtoBuilder title(String title) { this.title = title; return this; }
        public TaskRequestDtoBuilder description(String description) { this.description = description; return this; }
        public TaskRequestDtoBuilder priority(Priority priority) { this.priority = priority; return this; }
        public TaskRequestDtoBuilder status(TaskStatus status) { this.status = status; return this; }
        public TaskRequestDtoBuilder assignedToId(Long assignedToId) { this.assignedToId = assignedToId; return this; }

        public TaskRequestDto build() {
            return new TaskRequestDto(title, description, priority, status, assignedToId);
        }
    }
}
