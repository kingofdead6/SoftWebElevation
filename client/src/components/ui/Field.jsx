import React, { useId } from 'react';

// Underlined input with a label that floats up on focus or when filled.
const Field = ({ label, required = false, multiline = false, rows = 4, className = '', ...props }) => {
  const id = useId();
  const Tag = multiline ? 'textarea' : 'input';

  return (
    <div className={`relative ${className}`}>
      <Tag
        id={id}
        placeholder=" "
        required={required}
        rows={multiline ? rows : undefined}
        className={`peer block w-full border-b border-ink/20 bg-transparent pb-3 pt-7 text-lg text-ink outline-none transition-colors duration-300 focus:border-ink/40 ${
          multiline ? 'resize-none' : ''
        }`}
        {...props}
      />
      <label
        htmlFor={id}
        className="pointer-events-none absolute left-0 top-1 text-xs font-medium uppercase tracking-[0.14em] text-muted transition-all duration-300 ease-expo peer-placeholder-shown:top-7 peer-placeholder-shown:text-lg peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-focus:top-1 peer-focus:text-xs peer-focus:uppercase peer-focus:tracking-[0.14em] peer-focus:text-accent"
      >
        {label}
        {required && <span className="text-accent"> *</span>}
      </label>
      <span className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-accent transition-transform duration-500 ease-expo peer-focus:scale-x-100" />
    </div>
  );
};

export default Field;
