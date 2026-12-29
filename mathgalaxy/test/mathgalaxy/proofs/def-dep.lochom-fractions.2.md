# 分式的等价关系就是滤过余极限的等同关系，Ore 条件给上界、消去条件给等化
`def-dep.lochom-fractions` · 推出 · strong 边 · 根 `../`

`prop.calculus-of-fractions` 分式演算下的局部化 + `def.filtered-category` 滤过范畴 + `def.right-calculus-of-fractions` 右分式演算 → `prop.localization-hom-colim` 局部化的 Hom 是滤过余极限

**$J^{\mathrm{op}}$ 滤过。**
- 非空：$\mathrm{id}_X\in W$。
- 上界：设 $w_1:X_1\to X$、$w_2:X_2\to X$。对 $f=w_1$、$t=w_2$ 用 Ore 条件，得 $s':Z\to X_1$（$s'\in W$）与 $f':Z\to X_2$ 使 $w_1s'=w_2f'$。令 $w_3=w_1s'\in W$（$W$ 对复合封闭），则 $s':w_3\to w_1$、$f':w_3\to w_2$ 是 $J$ 中的态射，即 $J^{\mathrm{op}}$ 中 $w_1,w_2$ 都有到 $w_3$ 的态射。
- 等化：设 $u,v:w'\to w$ 是 $J$ 中的两个态射，即 $u,v:X'\to X_0$ 且 $wu=w'=wv$。由 $wu=wv$ 与消去条件（$w\in W$），存在 $s:D\to X'$、$s\in W$ 使 $us=vs$。令 $w''=w's\in W$，则 $s:w''\to w'$ 是 $J$ 的态射，且 $u s=vs$；在 $J^{\mathrm{op}}$ 中它等化 

> 续见 proofs/def-dep.lochom-fractions.3.md
