# 用中值定理比较对数的相邻割线斜率
`imp.young-log` · 推出 · strong 边 · 根 `../`

`def.real-power` 有理指数与实数指数幂 + `thm.mvt` Lagrange 中值定理 + `thm.elementary-derivatives` 初等函数的导数 → `lem.young-inequality` Young 不等式

若任一底数为零，则左边为零，而右边为零当且仅当两底数都为零。正底数相等时显然取等。其余情形交换两项及其权重后可设 $0<a<b$，令 $c=\lambda a+(1-\lambda)b$。由中值定理和 $1/x$ 严格递减，$(\log c-\log a)/(c-a)>(\log b-\log c)/(b-c)$，即 $\log c>\lambda\log a+(1-\lambda)\log b$。取指数即得严格不等式。
