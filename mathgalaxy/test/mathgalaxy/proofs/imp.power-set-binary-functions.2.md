# 由取值为一的点恢复子集
`imp.power-set-binary-functions` · 推出 · strong 边 · 根 `../`

`def.power-set` 幂集 𝒫(X) + `def.preimage` 像与原像 + `thm.product` 笛卡尔积存在 + `ax.sep` 分离公理模式 + `thm.arbitrary-product` 任意族笛卡尔积存在 + `prop.bijection-inverse` 双射与双侧逆 → `prop.power-set-binary-functions` 子集与二值映射的对应

反过来，给定 $f:X\to\{0,1\}$，令 $S=f^{-1}(\{1\})$，则 $S\in\mathcal P(X)$。若 $x\in S$，则 $f(x)=1=\chi_S(x)$。若 $x\notin S$，则 $f(x)\ne1$，而 $f(x)$ 只能取 $0$ 或 $1$，故 $f(x)=0=\chi_S(x)$。因此 $\chi_S=f$。

所以 $f\mapsto f^{-1}(\{1\})$ 是 $S\mapsto\chi_S$ 的双侧逆。由 `prop.bijection-inverse`，两者都是双射。∎
