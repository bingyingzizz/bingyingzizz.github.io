# 按函数值大小截断
`imp.lq-in-lp-plus-lr` · 推出 · strong 边 · 根 `../`

`def.lp-norm` L^p 空间与（拟）范数 + `def.essential-sup` 本性上确界与 L∞ + `prop.nonnegative-integral-order` 非负积分的单调性与零集不变性 → `prop.lq-in-lp-plus-lr` L^q 落在 L^p + L^r 里

取 $f \in L^q$，按「大」与「小」把它切开 ——



$$E := \{\, x : |f(x)| > 1 \,\}, \qquad g := f \chi_E, \qquad h := f \chi_{E^c}$$



当上方指数有限时，



$$|g|^p = |f|^p \chi_E \le |f|^q \chi_E, \qquad |h|^r = |f|^r \chi_{E^c} \le |f|^q \chi_{E^c}$$



（第二式用到 $|f| \le 1$ 在 $E^c$ 上成立。）于是 $g \in L^p$、$h \in L^r$。$r = \infty$ 时 $\|h\|_\infty \le 1$，显然。∎
