import clsx from 'clsx'
export function Label({ children, htmlFor }){ return <label htmlFor={htmlFor} className="label">{children}</label> }
export default function Input({ className, ...props }){
  return <input className={clsx('input', className)} {...props} />
}
