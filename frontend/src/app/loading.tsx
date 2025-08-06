import Image from "next/image";

type Props = {
  size: "xs" | "sm" | "md" | "lg" | "xl";
};

export default function Loading(props?: Props) {
  const size = (() => {
    switch (props?.size) {
      case "xs":
        return "100";
      case "sm":
        return "150";
      case "md":
        return "200";
      case "lg":
        return "250";
      case "xl":
        return "300";
      default:
        return "50";
    }
  })();

  return (
    <Image
      width={size}
      height={size}
      src={"/loading.gif"}
      alt={"Loading..."}
    />
  );
}
