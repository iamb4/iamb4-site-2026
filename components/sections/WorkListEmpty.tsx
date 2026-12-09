import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty";

/** Figma `Work list empty`: shown in place of the work cards when nothing matches. */
export function WorkListEmpty({ onReset }: { onReset: () => void }) {
  return (
    <Empty className="items-start justify-start gap-3 rounded-none bg-card p-11 text-left md:p-11">
      <EmptyHeader className="max-w-none items-start gap-3 text-left">
        <EmptyTitle className="text-card-title text-card-foreground">
          No work matches these filters
        </EmptyTitle>
        <EmptyDescription className="text-card-description">
          Try a wider year range or select more categories.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent className="max-w-none items-start pt-2">
        <Button
          variant="outline"
          className="bg-card shadow-none hover:bg-card/90"
          onClick={onReset}
        >
          Reset filters
        </Button>
      </EmptyContent>
    </Empty>
  );
}
