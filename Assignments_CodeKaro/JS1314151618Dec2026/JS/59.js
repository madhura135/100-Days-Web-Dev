// Fix the shallow copy problem manually, without JSON or structuredClone: 
// copy a two-level object by spreading the outer object and the nested object separately. 
// Verify that changing the nested value no longer affects the original.

