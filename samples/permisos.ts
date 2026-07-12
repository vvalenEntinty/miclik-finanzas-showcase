import type { Rol } from "./types";

/**
 * Permisos por rol:
 * - Admin: todo (editar, agregar, eliminar conceptos / empleados)
 * - Jefe:  edita y agrega, NO elimina (preserva histórico)
 * - Agente: solo lectura
 */
export const puedeEditar = (rol: Rol) => rol === "Admin" || rol === "Jefe";
export const puedeAgregar = (rol: Rol) => rol === "Admin" || rol === "Jefe";
export const puedeEliminar = (rol: Rol) => rol === "Admin";
