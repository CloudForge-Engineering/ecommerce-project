// Copyright The OpenTelemetry Authors
// SPDX-License-Identifier: Apache-2.0

import Link from 'next/link';
import * as S from './Banner.styled';

const Banner = () => {
  return (
    <S.Banner>
      <S.ImageContainer>
        <S.BannerImg />
      </S.ImageContainer>
      <S.TextContainer>
        <S.Title>Welcome to Tessy's EShop</S.Title>
        <S.Subtitle>
          The Art of Timeless Craft, Precision Engineering, &amp; Exquisite Adornment
        </S.Subtitle>
        <Link href="#hot-products">
          <S.GoShoppingButton>Check out the store</S.GoShoppingButton>
        </Link>
      </S.TextContainer>
    </S.Banner>
  );
};

export default Banner;
