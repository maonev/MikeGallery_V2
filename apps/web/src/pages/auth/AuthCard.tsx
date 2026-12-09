import { useId } from "react";
import type { InputHTMLAttributes, ReactNode } from "react";
import {
  TextureCardContent,
  TextureCardDescription,
  TextureCardFooter,
  TextureCardHeader,
  TextureCardStyled,
  TextureCardTitle,
  TextureSeparator,
} from "@/components/ui/texture-card";

interface AuthCardProps {
  title: string;
  description: string;
  footer: ReactNode;
  children: ReactNode;
}

export const AuthCard = ({
  title,
  description,
  footer,
  children,
}: AuthCardProps) => (
  <TextureCardStyled>
    <TextureCardHeader className="flex flex-col items-center gap-1 text-center">
      <TextureCardTitle>{title}</TextureCardTitle>
      <TextureCardDescription>{description}</TextureCardDescription>
    </TextureCardHeader>
    <TextureSeparator />
    <TextureCardContent>{children}</TextureCardContent>
    <TextureSeparator />
    <TextureCardFooter className="justify-center text-sm text-muted-foreground">
      {footer}
    </TextureCardFooter>
  </TextureCardStyled>
);

interface AuthFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export const AuthField = ({
  label,
  id,
  className = "",
  ...props
}: AuthFieldProps) => {
  const generatedId = useId();
  const inputId = id ?? generatedId;

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={inputId} className="text-sm font-medium text-foreground">
        {label}
      </label>
      <input
        {...props}
        id={inputId}
        className={`h-11 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-button-primary ${className}`}
      />
    </div>
  );
};

export const AuthSubmitButton = ({ children }: { children: ReactNode }) => (
  <button
    type="submit"
    className="mt-2 h-11 w-full rounded-lg bg-button-primary text-sm font-semibold text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:opacity-60">
    {children}
  </button>
);
