package com.tracker.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.tracker.dto.TaskRequestDto;
import com.tracker.entity.Priority;
import com.tracker.entity.Role;
import com.tracker.entity.TaskStatus;
import com.tracker.entity.User;
import com.tracker.repository.TaskRepository;
import com.tracker.repository.UserRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.hamcrest.Matchers.hasSize;
import static org.hamcrest.Matchers.is;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
class TaskControllerIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private TaskRepository taskRepository;

    @Autowired
    private ObjectMapper objectMapper;

    private User savedUser;

    @BeforeEach
    void setUp() {
        taskRepository.deleteAll();
        userRepository.deleteAll();

        User user = User.builder()
                .username("admin_user")
                .email("admin@company.com")
                .role(Role.ADMIN)
                .build();
        savedUser = userRepository.save(user);
    }

    @Test
    @DisplayName("Integration Test: Create Task and Retrieve All")
    void createAndGetTasksIntegration() throws Exception {
        TaskRequestDto request = TaskRequestDto.builder()
                .title("Database Migration Bug")
                .description("Column missing in user table migration script")
                .priority(Priority.CRITICAL)
                .status(TaskStatus.TODO)
                .assignedToId(savedUser.getId())
                .build();

        mockMvc.perform(post("/api/tasks")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.title", is("Database Migration Bug")))
                .andExpect(jsonPath("$.priority", is("CRITICAL")))
                .andExpect(jsonPath("$.status", is("TODO")))
                .andExpect(jsonPath("$.assignedTo.username", is("admin_user")));

        mockMvc.perform(get("/api/tasks"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(1)))
                .andExpect(jsonPath("$[0].title", is("Database Migration Bug")));
    }

    @Test
    @DisplayName("Integration Test: Validation Error Response")
    void createTask_ValidationError() throws Exception {
        TaskRequestDto invalidRequest = TaskRequestDto.builder()
                .title("A") // Invalid size < 3
                .description("Test")
                .priority(null) // Required
                .status(null) // Required
                .build();

        mockMvc.perform(post("/api/tasks")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(invalidRequest)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.error", is("Validation Failed")));
    }
}
