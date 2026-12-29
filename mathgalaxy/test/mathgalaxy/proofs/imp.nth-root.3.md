# 确界原理 + 二项式 $\implies$ n 次方根存在
`imp.nth-root` · 推出 · strong 边 · 根 `../`

`def.bound` 界与确界 + `prop.order-rules` 序与四则运算 + `prop.power-rules` 指数律与幂的单调性 + `prop.nonnegative-power-monotone` 非负底数的正整数幂严格递增 + `thm.binomial` 二项式定理 + `thm.bernoulli` Bernoulli 不等式 → `thm.nth-root` n 次方根

**单调性。** 非负底数的幂严格递增，所以 $a<a'$ 蕴含 $\sqrt[n]{a}<\sqrt[n]{a'}$，否则两根的幂给出相反不等式。

**乘法。** 任取非负元素 $c$。若 $a$ 或 $c$ 为零，乘积公式两端皆零。以下二者均为正。$(\sqrt[n]{a}\,\sqrt[n]{c})^{n} = ac$，左边的底为正，由唯一性得 $\sqrt[n]{ac} = \sqrt[n]{a}\,\sqrt[n]{c}$。同理，对任意整数 $m$，由指数律 $((\sqrt[n]{a})^m)^n=a^m$，且底数为正，负指数也有定义，由正根唯一性得 $\sqrt[n]{a^m}=(\sqrt[n]{a})^m$。
