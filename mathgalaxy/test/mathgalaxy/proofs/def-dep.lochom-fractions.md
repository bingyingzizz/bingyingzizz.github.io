# 分式的等价关系就是滤过余极限的等同关系，Ore 条件给上界、消去条件给等化
`def-dep.lochom-fractions` · 推出 · strong 边 · 根 `../`

`prop.calculus-of-fractions` 分式演算下的局部化 + `def.filtered-category` 滤过范畴 + `def.right-calculus-of-fractions` 右分式演算 → `prop.localization-hom-colim` 局部化的 Hom 是滤过余极限

固定 $X$。令 $J$ 为下述范畴：对象是 $w:X'\to X$（$w\in W$），态射 $w'\to w$ 是 $u:X''\to X'$（$w':X''\to X$，满足 $w u=w'$）。函子 $F:J^{\mathrm{op}}\to\mathbf{Set}$，$F(w)=\operatorname{Hom}_{\mathcal C}(X',Y)$，对 $u$ 取预复合 $-\circ u$。所求余极限就是 $\varinjlim_{J^{\mathrm{op}}}F$。

> 续见 proofs/def-dep.lochom-fractions.2.md
