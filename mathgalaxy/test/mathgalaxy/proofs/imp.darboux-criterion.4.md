# 可积的定义 $\implies$ Darboux 判据
`imp.darboux-criterion` · 推出 · strong 边 · 根 `../`

`def.riemann-integrable` Riemann 可积 + `def.darboux-sum` 上和与下和 + `prop.darboux-refinement` Darboux 和的夹逼与加细单调性 → `thm.darboux-criterion` Darboux 判据

**(ii) 设标记和收敛到 $I$。** 给定 $\varepsilon > 0$，取 $\delta$ 使 $\|P\| < \delta$ 时对一切标记 $|S(f, P, \xi) - I| < \varepsilon$。固定这样的分割 $P$。取标记 $\xi_i$ 使 $f(\xi_i) > M_i - \varepsilon/(b-a)$，得 $U(f, P) - \varepsilon < S(f, P, \xi) < I + \varepsilon$，即 $U(f, P) < I + 2\varepsilon$；取标记使 $f(\xi_i) < m_i + \varepsilon/(b-a)$，同理 $L(f, P) > I - 2\varepsilon$。所以 $U^{*} \le U(f, P) < I + 2\varepsilon$、$L^{*} \ge L(f, P) > I - 2\varepsilon$。$\varepsilon$ 任意，故 $U^{*} \le I \le L^{*}$，结合 

> 续见 proofs/imp.darboux-criterion.5.md
