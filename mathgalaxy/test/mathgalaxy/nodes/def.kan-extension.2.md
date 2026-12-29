# Kan 延拓　`def.kan-extension`　·　续页（第 2 页）
[在星图里打开](../#n=def.kan-extension)　·　第 1 页 [nodes/def.kan-extension.md](./def.kan-extension.md)

## 陈述（续）
给定函子 $p:\mathcal C\to\mathcal C'$ 与 $F:\mathcal C\to\mathcal D$，记沿 $p$ 的预复合为 $p^*G=G\circ p$。**左 Kan 延拓**由 $p_!F:\mathcal C'\to\mathcal D$ 和自然变换 $\eta:F\to p^*p_!F$ 组成，使对每个 $G:\mathcal C'\to\mathcal D$ 都有双射
$$\operatorname{Nat}(p_!F,G)\longrightarrow\operatorname{Nat}(F,p^*G),\qquad u\longmapsto (p^*u)\eta.$$
**右 Kan 延拓**由 $p_*F$ 和 $\varepsilon:p^*p_*F\to F$ 组成，要求
$$\operatorname{Nat}(G,p_*F)\longrightarrow\operatorname{Nat}(p^*G,F),\qquad v\longmapsto\varepsilon(p^*v)$$
为双射。各函子范畴取在能容纳这些自然变换集的宇宙中。

> 续见 [nodes/def.kan-extension.3.md](./def.kan-extension.3.md)
