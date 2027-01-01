# 限制到增广的核，用 $S^0$ 的对换排除自然分裂
`imp.reduced-homology-properties` · 推出 · strong 边 · 根 `../`

`def.reduced-homology` 约化同调 + `prop.singular-chain-functor` 奇异链与同调的函子性 + `thm.homotopy-invariance` 同伦不变性 + `prop.point-homology` 一点的奇异同调 → `prop.reduced-homology-properties` 约化同调的函子性

**零次短正合列。** 若 $x\in X$，则 $\bar\varepsilon_X[x]=1$，故 $\bar\varepsilon_X$ 满，所列短序列正合，且 $1\mapsto[x]$ 是截面。每个类 $a\in H_0(X)$ 唯一写成 $\bigl(a-\bar\varepsilon_X(a)[x]\bigr)+\bar\varepsilon_X(a)[x]$，其中第一项属于 $\widetilde H_0(X)$，由此得直和分解。第一段的 $\bar\varepsilon_Yf_*=\bar\varepsilon_X$ 及 $f_*$ 对核的限制就是短正合列的自然性。若 $X$ 可缩，上一段给出 $\widetilde H_0(X)=0$，由正合性 $\bar\varepsilon_X$ 是同构。

> 续见 proofs/imp.reduced-homology-properties.4.md
