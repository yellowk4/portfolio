import type { NextConfig } from "next";

/**
 * GitHub Pages 배포 설정.
 * Pages는 정적 파일만 서빙하므로 output: 'export'로 전체를 HTML로 뽑는다.
 * 프로젝트 페이지는 https://yellowk4.github.io/portfolio/ 처럼
 * 리포 이름이 경로에 붙어서, 그때만 basePath를 준다 (로컬 개발은 / 그대로).
 */
const isPages = process.env.DEPLOY_TARGET === "pages";
const basePath = isPages ? "/portfolio" : "";

const nextConfig: NextConfig = {
  reactCompiler: true,
  output: "export",
  basePath,
  images: { unoptimized: true },
  env: {
    // 마크다운 속 그림처럼 직접 쓴 /경로 앞에 붙일 값 (코드에서 참조)
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
};

export default nextConfig;
