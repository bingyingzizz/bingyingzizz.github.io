# 振幅判据 $\implies$ 线性与区间可加
`imp.integral-linear` · 推出 · strong 边 · 根 `../`

`thm.riemann-criterion` 可积的振幅判据 + `prop.darboux-refinement` Darboux 和的夹逼与加细单调性 + `def.riemann-integrable` Riemann 可积 → `prop.integral-linear` 积分的线性与区间可加

故 $f + g$ 可积。
2. 对任意同一分割与标记，$S(f+g,P,\xi)=S(f,P,\xi)+S(g,P,\xi)$。使网格足够小，右边两个和与相应积分的误差各小于 $\varepsilon/2$，则左边与两积分之和的误差小于 $\varepsilon$，由积分定义得到加法公式。
3. 同理，$S(cf,P,\xi)=cS(f,P,\xi)$。只要原标记和误差小于 $\varepsilon/(1+|c|)$，数乘后误差就小于 $\varepsilon$，故 $cf$ 可积并满足数乘公式。
4. **区间可加**：设 $P$ 是 $[a, b]$ 的分割，取 $c$ 为分割点，则 $P$ 分裂成 $[a, c]$ 与 $[c, b]$ 的分割，$U(f, P) = U_{[a,c]}(f) + U_{[c,b]}(f)$（$L$ 同）。

> 续见 proofs/imp.integral-linear.3.md
