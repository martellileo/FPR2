package br.edu.ifsp.pep.auth.service;

import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import br.edu.ifsp.pep.auth.repository.UserRepository;

@Service
public class AuthorizationService implements UserDetailsService {

    // @Autowired
    // private UserRepository userRepository;
    private final UserRepository userRepository;

    AuthorizationService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        return userRepository.findByLogin(username);
    }

}
