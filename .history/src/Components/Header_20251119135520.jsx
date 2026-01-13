export default function Header({ title = 'AgroTool' }) {
  return (
    <header className="bg-green-600 text-white p-4">
      <h1 className="text-xl font-semibold">{title}</h1>
    </header>
  )
}