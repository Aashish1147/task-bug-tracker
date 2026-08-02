package com.tracker.service;

import com.tracker.dto.UserDto;
import com.tracker.entity.Role;

import java.util.List;

public interface UserService {

    UserDto createUser(UserDto userDto);

    UserDto getUserById(Long id);

    List<UserDto> getAllUsers();

    List<UserDto> getUsersByRole(Role role);

    void deleteUser(Long id);
}
