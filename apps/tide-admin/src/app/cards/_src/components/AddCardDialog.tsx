"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import {
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,
  DialogTrigger,
  Field,
  Input,
  NumberFormatInput,
} from "@tide-design/components";
import { PlusIcon } from "@tide-design/icons";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";

import { toasts } from "@/libs/toasts";

import { type AddCardValues, createAddCardSchema } from "../libs/addCardSchema";

const EMPTY_VALUES: AddCardValues = { nickname: "", number: "", expiry: "", cvc: "" };

/**
 * 「카드 추가」 버튼과 다이얼로그. 저장은 목업이라 Toast만 띄우고 목록은 그대로다.
 * 검증은 zod 스키마로 하고 오류는 tide `Field`의 `error`로 보인다. `Field required`가 붙이는 네이티브
 * `required` 말풍선은 `noValidate`로 끈다(별표·스크린리더의 필수 안내는 남는다).
 */
export function AddCardDialog() {
  const [open, setOpen] = useState(false);
  const {
    control,
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<AddCardValues>({
    defaultValues: EMPTY_VALUES,
    // 만료일이 지났는지는 제출 시점 기준이라 검증할 때마다 스키마를 만든다.
    resolver: (values, context, options) =>
      zodResolver(createAddCardSchema(new Date()))(values, context, options),
  });

  function handleOpenChange(next: boolean) {
    // 다시 열 때 지난 입력·오류를 비운다. 닫을 때 비우면 닫히는 애니메이션 중에 내용이 사라진다.
    if (next) reset(EMPTY_VALUES);
    setOpen(next);
  }

  function onSubmit({ nickname }: AddCardValues) {
    setOpen(false);
    toasts.add({
      title: "카드를 추가했습니다",
      description: `${nickname || "새 카드"} (목업이라 목록에는 보이지 않습니다)`,
      color: "success",
    });
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger render={<Button startIcon={<PlusIcon />} />}>카드 추가</DialogTrigger>
      <DialogContent>
        <DialogTitle>카드 추가</DialogTitle>
        <DialogDescription>결제에 쓸 카드 정보를 입력하세요.</DialogDescription>
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-4">
          <Field label="카드 별칭" error={errors.nickname?.message}>
            <Input {...register("nickname")} placeholder="예: 업무용" />
          </Field>
          <Controller
            control={control}
            name="number"
            render={({ field: { onChange, value, ...field }, fieldState }) => (
              <Field label="카드 번호" required error={fieldState.error?.message}>
                <NumberFormatInput
                  {...field}
                  value={value}
                  onValueChange={({ digits }) => onChange(digits)}
                  mask="#### #### #### ####"
                  autoComplete="cc-number"
                  placeholder="0000 0000 0000 0000"
                />
              </Field>
            )}
          />
          <div className="grid grid-cols-2 gap-4">
            <Controller
              control={control}
              name="expiry"
              render={({ field: { onChange, value, ...field }, fieldState }) => (
                <Field label="만료일" required error={fieldState.error?.message}>
                  <NumberFormatInput
                    {...field}
                    value={value}
                    onValueChange={({ digits }) => onChange(digits)}
                    mask="##/##"
                    autoComplete="cc-exp"
                    placeholder="MM/YY"
                  />
                </Field>
              )}
            />
            <Controller
              control={control}
              name="cvc"
              render={({ field: { onChange, value, ...field }, fieldState }) => (
                <Field label="CVC" required error={fieldState.error?.message}>
                  <NumberFormatInput
                    {...field}
                    value={value}
                    onValueChange={({ digits }) => onChange(digits)}
                    mask="####"
                    autoComplete="cc-csc"
                    placeholder="123"
                  />
                </Field>
              )}
            />
          </div>
          <DialogFooter>
            <DialogClose render={<Button variant="outline" color="neutral" />}>취소</DialogClose>
            <Button type="submit">추가</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
