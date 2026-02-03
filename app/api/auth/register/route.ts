// POST /api/auth/register
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, password } = body;

    // In a real application, you would validate and store user data in a database
    // For this example, we'll simulate a successful registration
    if (name && email && password && password.length >= 6) {
      // Generate a mock JWT token (in a real app, this would be a real JWT)
      const token = `mock-jwt-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
      
      return Response.json({
        success: true,
        token,
        user: {
          id: 1,
          email,
          name
        }
      });
    } else {
      return Response.json(
        { success: false, message: 'Invalid registration data' },
        { status: 400 }
      );
    }
  } catch (error) {
    return Response.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    );
  }
}