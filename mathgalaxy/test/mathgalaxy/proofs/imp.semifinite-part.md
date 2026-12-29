# 先逼近有限个分块，再让分块数趋于无穷
`imp.semifinite-part` · 推出 · strong 边 · 根 `../`

`def.semifinite-part` 半有限部分 + `def.semifinite-measure` 半有限测度 + `def.measure` 测度 + `prop.measure-basic` 测度的基本性质 + `def.bound` 界与确界 → `prop.semifinite-part` 半有限部分的基本性质

由单调性 $\mu_0(E)\le\mu(E)$。若右端有限，可取 $F=E$，故等号成立，特别地空集取零。

令 $E=\bigsqcup_{j\ge1}E_j$。对每个有限测度的可测子集 $F\subseteq E$，
$$\mu(F)=\sum_j\mu(F\cap E_j)\le\sum_j\mu_0(E_j).$$
对 $F$ 取上确界，得 $\mu_0(E)\le\sum_j\mu_0(E_j)$。反过来，在前 $n$ 块中任取有限测度的可测子集 $F_j\subseteq E_j$。其并测度有限，故 $\mu_0(E)\ge\sum_{j=1}^n\mu(F_j)$。依次对各项取上确界，再令 $n\to\infty$ 即得反向不等式。因此 $\mu_0$ 是测度。

若 $\mu_0(E)=\infty$，可取 $F\subseteq E$ 使 $0<\mu(F)<\infty$，此时 $\mu_0(F)=\mu(F)$，故 $\mu_0$ 半有限。这也给出等号条件的必要性。

> 续见 proofs/imp.semifinite-part.2.md
