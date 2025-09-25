
import { NextResponse } from 'next/server';

import workersData from '../../../../workers.json';

export async function GET() {
  try {
 
    return NextResponse.json(workersData);
    
  } catch (error) {

    console.error('API Route Error:', error);
    return NextResponse.json(
      { message: 'An unexpected error occurred on the server.' },
      { status: 500 }
    );
  }
}

