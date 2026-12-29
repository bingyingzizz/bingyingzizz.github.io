# 沿逗号范畴取余极限
`imp.kan-extension-exists` · 推出 · strong 边 · 根 `../`

`def.kan-extension` Kan 延拓 + `def.comma-category` 逗号范畴 + `def.limit` 极限/余极限 + `ax.choice` 选择公理 → `prop.kan-extension-exists` 有余极限时 Kan 延拓总存在

**证明。**（设各逗号范畴 $p\downarrow X'$ 都小，$\mathcal{D}$ 有所有小余极限；写 $\pi_{X'} : p\downarrow X' \to \mathcal{C}$，$(X, f) \mapsto X$ 为遗忘函子。）
**（一）造 $p_{!}F$ 在对象上的值。** 对每个 $X' \in \mathcal{C}'$，按 `def.comma-category`，逗号范畴 $p \downarrow X'$ 的对象是 $(X, f : p(X) \to X')$（$X \in \mathcal{C}$），态射 $(X, f) \to (Y, f')$ 是 $\mathcal{C}$ 中使 $f' \circ p(u) = f$ 的 $u : X \to Y$。

> 续见 proofs/imp.kan-extension-exists.2.md
