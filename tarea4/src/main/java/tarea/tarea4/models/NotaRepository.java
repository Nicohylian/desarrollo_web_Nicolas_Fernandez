package tarea.tarea4.models;

import java.util.Optional;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface NotaRepository extends JpaRepository<Nota, Integer> {
    Page<Nota> findAllByOrderByIdDesc(Pageable pageable);

    Optional<Nota> findByActividadId(Integer actividadId);
    
}
