# 有限层单根提升与逆极限
`imp.hensel-p-adic-simple-root` · 推出 · strong 边 · 根 `../`

`lem.hensel-simple-congruence` Hensel 引理：单根逐级提升 + `cor.p-adic-residue-quotients` p 进整数环的有限商环 + `thm.p-adic-integers-inverse-limit` p 进整数环是逆极限 + `def.polynomial-ring-over-ring` 交换环上的多项式环 + `def.formal-derivative` 形式导数 + `def.ring-hom` 环同态 → `thm.hensel-p-adic-simple-root` Hensel 引理：p 进单根提升

由 $p$ 进整数环的逆极限定理，相容族 $(b_n)_{n\ge1}$ 确定唯一元素 $\alpha\in\mathbb Z_p$。其第一坐标即 $a$ 的模 $p$ 类。又 $f(\alpha)$ 的每一个坐标均为零；逆极限映射是单射，故 $f(\alpha)=0$。若另有根 $\beta$ 与 $a$ 模 $p$ 同余，则其每一坐标都是上述唯一的 $b_n$，由单射性 $\beta=\alpha$。
