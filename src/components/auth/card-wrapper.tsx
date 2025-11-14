"use client";

import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Header } from "@/components/auth/header";
import { Social } from "@/components/auth/social";
import { BackButton } from "@/components/auth/back-button";

interface BackButtonsLabelAndHrefProps {
  label: string;
  href: string;
}

interface CardWrapperProps {
  children: React.ReactNode;
  headerLabel: string;
  showSocial?: boolean;
  backButtonsLabelAndHref: BackButtonsLabelAndHrefProps[];
}

export const CardWrapper = ({
  children,
  headerLabel,
  backButtonsLabelAndHref,
  showSocial,
}: CardWrapperProps) => {
  return (
    <Card className="w-[400px] shadow-md">
      <CardHeader>
        <Header label={headerLabel} />
      </CardHeader>
      <CardContent>{children}</CardContent>
      {showSocial && (
        <CardFooter>
          <Social />
        </CardFooter>
      )}
      <CardFooter className="flex flex-col items-center justify-center">
        {backButtonsLabelAndHref.length > 0 &&
          backButtonsLabelAndHref.map((item, index) => {
            return (
              <BackButton key={index} label={item.label} href={item.href} />
            );
          })}
      </CardFooter>
    </Card>
  );
};
