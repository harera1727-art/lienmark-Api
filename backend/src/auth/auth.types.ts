/**
 * Authenticated request shape shared by controllers that run behind `JwtAuthGuard`.
 * Mirrors `JwtStrategy.validate()` in `jwt.strategy.ts`.
 */
export interface AuthenticatedRequest {
  user: { address: string; sub: string };
}
