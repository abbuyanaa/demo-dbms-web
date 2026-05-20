// middleware.ts
import { NextResponse } from 'next/server';
import { middlewareFetchAPI } from '@/middleware/fetchAPI';

// 메뉴 카테고리. DB에서 불러오는 방법도 있으나, 너무 잦은 호출이 발생할 수 있어 하드코딩 처리.
const menuCategories = ['/', '/standard', '/sys', '/hr', '/schedule', '/purchase', '/production', '/quality', '/inv'];
export async function middleware(req) {
  try {
    // const { pathname } = req.nextUrl;
    // if (pathname) {

    //   const parts = pathname.split('/');
    //   const rootFolderPath = '/' + (parts[1] || '');
    //   const mobileRootFolderPath = parts[1] === 'mobile' && '/' + (parts[2] || '');
    //   if (menuCategories.includes(rootFolderPath) || menuCategories.includes(mobileRootFolderPath)) {
    //     // 업무 화면 진입. 메뉴/유저정보 최종 반영 시간 쿠키로 저장 & 프론트 전달
    //     const cookieHeader = req.headers.get('cookie') || '';
    //     const lastUpdateInfo = await middlewareFetchAPI(`/user/loadWebLastUpdateCheck?addr=${pathname}`, {
    //       headers: {
    //         cookie: cookieHeader,
    //       },
    //     });

    //     if (lastUpdateInfo.status === 401) {
    //       const url = req.nextUrl.clone();
    //       url.pathname = '/login';
    //       return NextResponse.rewrite(url);
    //     } else if (lastUpdateInfo?.status !== 200) {
    //       const url = req.nextUrl.clone();
    //       url.pathname = `/error/${lastUpdateInfo.status}`;
    //       return NextResponse.rewrite(url);
    //     } else {
    //       const response = NextResponse.next();
    //       response.cookies.set({
    //         name: 'latestAuthUpdate',
    //         value: JSON.stringify(lastUpdateInfo.data),
    //         httpOnly: false,
    //       });
    //       return response;
    //     }
    //   } else {
    //     return NextResponse.next();
    //   }
    // }
    return NextResponse.next();
  } catch (error) {
    console.error('middleware Error: ', error);
    const url = req.nextUrl.clone();
    url.pathname = '/error/500';
    return NextResponse.rewrite(url);
  }
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
