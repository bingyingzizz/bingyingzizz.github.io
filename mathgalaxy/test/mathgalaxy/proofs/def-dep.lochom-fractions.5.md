# 分式的等价关系就是滤过余极限的等同关系，Ore 条件给上界、消去条件给等化
`def-dep.lochom-fractions` · 推出 · strong 边 · 根 `../`

`prop.calculus-of-fractions` 分式演算下的局部化 + `def.filtered-category` 滤过范畴 + `def.right-calculus-of-fractions` 右分式演算 → `prop.localization-hom-colim` 局部化的 Hom 是滤过余极限

个共同细化 $w_3\to w_2\leftarrow w_5$ 取上界后，到 $w_2$ 的两个态射还需用等化性进一步等化）。所以 $[g,w]\mapsto gw^{-1}$ 给出 $\varinjlim F\to\operatorname{Hom}_{\mathrm{ho}}(X,Y)$ 的双射，每个态射都是分式（同一命题）。滤过性是这里能把余极限算成等价类的原因；没有 Ore 与消去条件，这个关系的传递性不再有保证。$\blacksquare$
