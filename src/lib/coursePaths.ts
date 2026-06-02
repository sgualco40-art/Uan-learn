export function coursesPath(): string {
  return '/cursos';
}

export function coursePath(courseId: string): string {
  return `/cursos/${courseId}`;
}

export function modulePath(courseId: string, moduleId: string): string {
  return `/cursos/${courseId}/${moduleId}`;
}

export function lessonPath(courseId: string, moduleId: string, lessonId: string): string {
  return `/cursos/${courseId}/${moduleId}/leccion/${lessonId}`;
}

export function certificatePath(courseId: string, blockId: string): string {
  return `/cursos/${courseId}/certificado/${blockId}`;
}

/** Clave única de certificado entre cursos (evita colisión block-1). */
export function certificateKey(courseId: string, blockId: string): string {
  return `${courseId}::${blockId}`;
}

export function parseCertificateKey(key: string): { courseId: string; blockId: string } | null {
  const i = key.indexOf('::');
  if (i < 0) return null;
  return { courseId: key.slice(0, i), blockId: key.slice(i + 2) };
}
