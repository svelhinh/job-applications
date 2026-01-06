import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldGroup, FieldSet } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import type { Application } from "@/types/Application";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import StatusDropdown from "@/components/StatusDropdown";

const applicationSchema = z.object({
  company: z.string().min(1),
  role: z.string().min(1),
  status: z.string().min(1),
});

const AddApplication = ({
  onAddApplication,
}: {
  onAddApplication: (application: Application) => void;
}) => {
  const form = useForm<z.infer<typeof applicationSchema>>({
    resolver: zodResolver(applicationSchema),
    mode: "onChange",
    defaultValues: {
      company: "",
      role: "",
      status: "",
    },
  });

  const onSubmit = (data: z.infer<typeof applicationSchema>) => {
    onAddApplication({
      id: crypto.randomUUID() as string,
      company: data.company,
      role: data.role,
      status: data.status,
    });

    form.reset();
  };

  return (
    <Card className="rounded-lg md:w-1/2">
      <CardHeader>
        <CardTitle className="text-2xl font-bold">Add Application</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <FieldSet>
            <FieldGroup className="gap-4">
              <Controller
                name="company"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <Input
                      required
                      {...field}
                      placeholder="Company"
                      aria-invalid={fieldState.invalid}
                    />
                  </Field>
                )}
              />
              <Controller
                name="role"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <Input
                      required
                      {...field}
                      placeholder="Role"
                      aria-invalid={fieldState.invalid}
                    />
                  </Field>
                )}
              />
              <Controller
                name="status"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <StatusDropdown
                      value={field.value}
                      onChange={field.onChange}
                    />
                  </Field>
                )}
              />

              <Field className="pt-4">
                <Button
                  disabled={
                    form.formState.isSubmitting || !form.formState.isValid
                  }
                  type="submit"
                  className="text-md cursor-pointer bg-[#1677e1] hover:bg-[#1677e1]/80"
                >
                  Add Application
                </Button>
              </Field>
            </FieldGroup>
          </FieldSet>
        </form>
      </CardContent>
    </Card>
  );
};

export default AddApplication;
