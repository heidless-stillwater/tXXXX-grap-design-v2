export function Logo(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 256 256"
      {...props}
    >
      <path fill="none" d="M0 0h256v256H0z" />
      <path
        fill="currentColor"
        d="M128 24a104 104 0 1 0 104 104A104.11 104.11 0 0 0 128 24Zm0 192a88 88 0 1 1 88-88 88.1 88.1 0 0 1-88 88Z"
      />
      <path
        fill="currentColor"
        d="M168 96H88a8 8 0 0 0 0 16h52v40h-52a8 8 0 0 0 0 16h80a8 8 0 0 0 8-8v-48a8 8 0 0 0-8-8Z"
      />
    </svg>
  );
}
