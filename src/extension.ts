// Импортируем модуль vscode, который содержит API для взаимодействия с VS Code
import * as vscode from 'vscode';

export function activate(context: vscode.ExtensionContext) {
	console.log("!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!")
	let disposable = vscode.commands.registerCommand("hotkeysShower.show", async () => {
		const items: vscode.QuickPickItem[] = [
			{
				label: "💾 CTRL + S",
				description: ""
			},
			{
				label: "📁 CTRL + K",
				description: "Open Folder"
			},
			{
				label: "📄 CTRL + O",
				description: "Open File"
			},
			{
				label: "<---------------------------------------------Sidebar------------------------------------------------------>",
				description: "Separator",
			},
			{
				label: "📄 CTRL + SHIFT + E",
				description: "Open File Explorer"
			},
			{
				label: "⚙️ CTRL + SHIFT + G",
				description: "Open GIT"
			},
			{
				label: "⚙️ CTRL + ALT + SHIFT + G",
				description: "Open GitLens"
			},
			{
				label: "⚙️ CTRL + SHIFT + ALT + I",
				description: "Open GitLens Inspect"
			},
			{
				label: "🔴 CTRL + SHIFT + D",
				description: "Oepn Debug"
			},
			{
				label: "📦 CTRL + SHIFT + X",
				description: "Open Extensions"
			}
		];

		await vscode.window.showQuickPick(items, {
			title: "Main Hotkeys",
			placeHolder: "Press ESC to close this menu.",
			canPickMany: false
		})
	});

	context.subscriptions.push(disposable)
}

// This method is called when your extension is deactivated
export function deactivate() {}
