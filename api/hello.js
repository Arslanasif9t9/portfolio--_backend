// This is your first API endpoint!
export default function handler(request, response) {
  response.status(200).json({
    message: "Hello! I'm your backend server!",
    time: new Date().toISOString(),
    tip: "You can change this message to anything!"
  });
}