# 沿预复合与右 Kan 延拓的伴随转移层条件
`imp.cocontinuous-covering-lifting` · 推出 · strong 边 · 根 `../`

`def.cocontinuous-functor` 余连续函子 + `thm.induced-topos-morphism` 任意函子诱导拓扑斯态射 + `lem.yoneda` 米田引理 + `def.sheaf` 层 + `thm.sheafification` 层化 + `prop.sieve-covering-equivalent` 覆盖筛的四条等价 + `def.topos-morphism` 拓扑斯的态射 → `prop.cocontinuous-covering-lifting` 余连续函子的覆盖提升判据

**覆盖提升推出余连续。** 设 $R$ 覆盖 $X$。$(g^*h_X)(X')$ 的元素是箭头 $v:g(X')\to X$。满足 $v\,g(f')\in R$ 的 $f':Y'\to X'$ 组成的筛记为 $R_v$，它由 $v^*R$ 提升得到，因此覆盖 $X'$。给定 $\varphi:g^*R\to i'F$，截面 $\varphi(v\,g(f'))$ 在 $R_v$ 上组成匹配族，唯一粘合为 $\psi(v)\in F(X')$。对 $w:Y'\to X'$，$F(w)\psi(v)$ 与 $\psi(v\,g(w))$ 在 $R_{v\,g(w)}=w^*R_v$ 上相同，由分离性相等，故 $\psi$ 自然。它限制为 $\varphi$，且由分离性唯一。所以 $(\ast)$ 是双射，$\operatorname{Ran}_{g^{\mathrm{op}}}(i'F)$ 是

> 续见 proofs/imp.cocontinuous-covering-lifting.3.md
