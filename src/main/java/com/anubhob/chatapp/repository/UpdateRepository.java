package com.anubhob.chatapp.repository;

import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;

import com.anubhob.chatapp.model.Update;

public interface UpdateRepository extends MongoRepository<Update, String> {

    List<Update> findAllByOrderByTimestampDesc();

}