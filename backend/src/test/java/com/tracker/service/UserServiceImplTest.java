package com.tracker.service;

import com.tracker.dto.UserDto;
import com.tracker.entity.Role;
import com.tracker.entity.User;
import com.tracker.exception.BadRequestException;
import com.tracker.exception.ResourceNotFoundException;
import com.tracker.repository.UserRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class UserServiceImplTest {

    @Mock
    private UserRepository userRepository;

    @InjectMocks
    private UserServiceImpl userService;

    private User sampleUser;
    private UserDto sampleUserDto;

    @BeforeEach
    void setUp() {
        sampleUser = User.builder()
                .id(1L)
                .username("john_dev")
                .email("john@company.com")
                .role(Role.DEVELOPER)
                .build();

        sampleUserDto = UserDto.builder()
                .id(1L)
                .username("john_dev")
                .email("john@company.com")
                .role(Role.DEVELOPER)
                .build();
    }

    @Test
    @DisplayName("createUser - Success")
    void createUser_Success() {
        when(userRepository.existsByUsername("john_dev")).thenReturn(false);
        when(userRepository.existsByEmail("john@company.com")).thenReturn(false);
        when(userRepository.save(any(User.class))).thenReturn(sampleUser);

        UserDto result = userService.createUser(sampleUserDto);

        assertNotNull(result);
        assertEquals("john_dev", result.getUsername());
        assertEquals(Role.DEVELOPER, result.getRole());
        verify(userRepository, times(1)).save(any(User.class));
    }

    @Test
    @DisplayName("createUser - Duplicate Username Exception")
    void createUser_DuplicateUsername_ThrowsException() {
        when(userRepository.existsByUsername("john_dev")).thenReturn(true);

        BadRequestException ex = assertThrows(BadRequestException.class, () -> userService.createUser(sampleUserDto));

        assertEquals("Username is already taken", ex.getMessage());
        verify(userRepository, never()).save(any());
    }

    @Test
    @DisplayName("createUser - Duplicate Email Exception")
    void createUser_DuplicateEmail_ThrowsException() {
        when(userRepository.existsByUsername("john_dev")).thenReturn(false);
        when(userRepository.existsByEmail("john@company.com")).thenReturn(true);

        BadRequestException ex = assertThrows(BadRequestException.class, () -> userService.createUser(sampleUserDto));

        assertEquals("Email is already registered", ex.getMessage());
        verify(userRepository, never()).save(any());
    }

    @Test
    @DisplayName("getUserById - Success")
    void getUserById_Success() {
        when(userRepository.findById(1L)).thenReturn(Optional.of(sampleUser));

        UserDto result = userService.getUserById(1L);

        assertNotNull(result);
        assertEquals(1L, result.getId());
        assertEquals("john_dev", result.getUsername());
    }

    @Test
    @DisplayName("getUserById - NotFound Exception")
    void getUserById_NotFound_ThrowsException() {
        when(userRepository.findById(99L)).thenReturn(Optional.empty());

        assertThrows(ResourceNotFoundException.class, () -> userService.getUserById(99L));
    }

    @Test
    @DisplayName("getAllUsers - Returns User List")
    void getAllUsers_ReturnsList() {
        when(userRepository.findAll()).thenReturn(List.of(sampleUser));

        List<UserDto> users = userService.getAllUsers();

        assertNotNull(users);
        assertEquals(1, users.size());
        assertEquals("john_dev", users.get(0).getUsername());
    }

    @Test
    @DisplayName("getUsersByRole - Returns Filtered List")
    void getUsersByRole_ReturnsFilteredList() {
        when(userRepository.findByRole(Role.DEVELOPER)).thenReturn(List.of(sampleUser));

        List<UserDto> users = userService.getUsersByRole(Role.DEVELOPER);

        assertEquals(1, users.size());
        assertEquals(Role.DEVELOPER, users.get(0).getRole());
    }

    @Test
    @DisplayName("deleteUser - Success")
    void deleteUser_Success() {
        when(userRepository.findById(1L)).thenReturn(Optional.of(sampleUser));
        doNothing().when(userRepository).delete(sampleUser);

        assertDoesNotThrow(() -> userService.deleteUser(1L));
        verify(userRepository, times(1)).delete(sampleUser);
    }
}
