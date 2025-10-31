import { axiosInstance } from "@/config/axios-instance";
import { NextRequest, NextResponse } from "next/server";

export const POST = async (request: NextRequest) => {
  const payload = await request.json();
  try {
    const response = await axiosInstance.post("/orders", payload);
    return NextResponse.json(response.data, { status: response.status });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message },
      { status: error.response?.status || 500 }
    );
  }
};
