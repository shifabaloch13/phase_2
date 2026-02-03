// POST /api/auth/login
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, password } = body;

    // In a real application, you would verify credentials against a database
    // For this example, we'll simulate a successful login
    if (email && password) {
      // Generate a mock JWT token (in a real app, this would be a real JWT)
      const token = `mock-jwt-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
      
      return Response.json({
        success: true,
        token,
        user: {
          id: 1,
          email,
          name: email.split('@')[0] // Just for demo purposes
        }
      });
    } else {
      return Response.json(
        { success: false, message: 'Invalid credentials' },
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