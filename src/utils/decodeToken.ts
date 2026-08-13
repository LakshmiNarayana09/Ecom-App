
interface TokenPayload {
  sub: string;
}

export const getUserIdFromToken = (
    token: string
  ): number | null => {
    try {
      const payload = token.split(".")[1];

      const decodedPayload = JSON.parse(
        atob(payload)
      ) as TokenPayload;

      return Number(decodedPayload.sub);
    } catch (error) {
      console.error("Failed to decode token");
      return null;
    }
  };