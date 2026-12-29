# 可积的定义 $\implies$ Darboux 判据
`imp.darboux-criterion` · 推出 · strong 边 · 根 `../`

`def.riemann-integrable` Riemann 可积 + `def.darboux-sum` 上和与下和 + `prop.darboux-refinement` Darboux 和的夹逼与加细单调性 → `thm.darboux-criterion` Darboux 判据

**(i) 设 $L^{*} = U^{*} =: I$。** 给定 $\varepsilon > 0$，取分割 $P_1, P_2$ 使 $L(f, P_1) > I - \varepsilon$、$U(f, P_2) < I + \varepsilon$，令 $P := P_1 \cup P_2$，由加细单调性 $L(f, P) > I - \varepsilon$、$U(f, P) < I + \varepsilon$。设 $P$ 有 $r$ 个分点，取 $\delta > 0$ 使 $2Mr\delta < \varepsilon$。对任意 $\|Q\| < \delta$ 与任意标记 $\xi$，由 $(*)$

$$I - 2\varepsilon < L(f, P) - 2Mr\|Q\| \le L(f, Q) \le S(f, Q, \xi) \le U(f, Q) \le U(f, P) + 2Mr\|Q\| < I + 2\varepsilon.$$

> 续见 proofs/imp.darboux-criterion.3.md
