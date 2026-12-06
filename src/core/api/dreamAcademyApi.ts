export const DREAM_API_CONFIG = {
  supabaseUrl: 'https://zlchwtbgukqtypxelrnq.supabase.co',
  supabaseAnonKey: 'sb_publishable_shnDLfCYYT6n7ilO_ewT6g_6AOmDNUG',
  webBaseUrl: 'https://www.dreamsacademy.online',
  whatsappNumber: '923001234567',
} as const;

export interface WebVideoItem {
  id: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  thumbnail?: string;
}

export interface DvmCourseRow {
  dvm_id: string;
  dvm_title: string;
  dvm_sindhi_title: string;
  dvm_price: string;
  dvm_duration: string;
  dvm_category: string;
  dvm_instructor_name: string;
}

export interface DvmEnrollmentPayload {
  dvm_name: string;
  dvm_phone: string;
  dvm_age?: string | number;
  dvm_district: string;
  dvm_course_id: string;
  dvm_course_title: string;
  dvm_price: string;
  dvm_instructor: string;
}

function getSupabaseHeaders(accessToken?: string): Record<string, string> {
  return {
    apikey: DREAM_API_CONFIG.supabaseAnonKey,
    Authorization: `Bearer ${accessToken ?? DREAM_API_CONFIG.supabaseAnonKey}`,
    'Content-Type': 'application/json',
  };
}

export async function fetchYouTubeVideosFromWeb(): Promise<WebVideoItem[]> {
  try {
    const res = await fetch(`${DREAM_API_CONFIG.webBaseUrl}/api/youtube/videos`);
    if (!res.ok) {
      return [];
    }
    const json = (await res.json()) as { videos?: WebVideoItem[] };
    return Array.isArray(json.videos) ? json.videos : [];
  } catch {
    return [];
  }
}

export async function fetchCoursesFromSupabase(): Promise<DvmCourseRow[]> {
  try {
    const res = await fetch(
      `${DREAM_API_CONFIG.supabaseUrl}/rest/v1/dvm_courses?select=*`,
      { headers: getSupabaseHeaders() },
    );
    if (!res.ok) {
      return [];
    }
    const data = (await res.json()) as DvmCourseRow[];
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

export async function submitEnrollmentToSupabase(
  payload: DvmEnrollmentPayload,
): Promise<boolean> {
  try {
    const res = await fetch(
      `${DREAM_API_CONFIG.supabaseUrl}/rest/v1/dvm_enrollments`,
      {
        method: 'POST',
        headers: {
          ...getSupabaseHeaders(),
          Prefer: 'return=minimal',
        },
        body: JSON.stringify(payload),
      },
    );
    return res.ok;
  } catch {
    return false;
  }
}

export async function signInWithSupabaseEmail(
  email: string,
  password: string,
): Promise<{ userId: string; accessToken: string } | null> {
  try {
    const res = await fetch(
      `${DREAM_API_CONFIG.supabaseUrl}/auth/v1/token?grant_type=password`,
      {
        method: 'POST',
        headers: getSupabaseHeaders(),
        body: JSON.stringify({ email, password }),
      },
    );
    if (!res.ok) {
      return null;
    }
    const json = (await res.json()) as {
      access_token?: string;
      user?: { id?: string };
    };
    if (json.access_token && json.user?.id) {
      return { userId: json.user.id, accessToken: json.access_token };
    }
    return null;
  } catch {
    return null;
  }
}

export async function signUpWithSupabaseEmail(
  email: string,
  password: string,
  fullName: string,
): Promise<{ userId: string } | null> {
  try {
    const res = await fetch(`${DREAM_API_CONFIG.supabaseUrl}/auth/v1/signup`, {
      method: 'POST',
      headers: getSupabaseHeaders(),
      body: JSON.stringify({
        email,
        password,
        data: { full_name: fullName },
      }),
    });
    if (!res.ok) {
      return null;
    }
    const json = (await res.json()) as { user?: { id?: string } };
    if (json.user?.id) {
      return { userId: json.user.id };
    }
    return null;
  } catch {
    return null;
  }
}
