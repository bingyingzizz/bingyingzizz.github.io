# 按递推式逐条归纳
`imp.nat-arith-laws` · 推出 · strong 边 · 根 `../`

`prop.nat-arith-existence` 自然数加法与乘法的存在唯一性 + `thm.induction` 归纳原理与递推定义 + `prop.nat-well-order` 自然数的良序性 → `thm.nat-arith-laws` 自然数的运算律

**④ 结合律**：对 $k$ 归纳。零次两边都是 $m+n$，后继步由加法递推及归纳假设得 $(m+n)+S(k)=S((m+n)+k)=S(m+(n+k))=m+(n+S(k))$。

**⑤ 乘法**：先证 $0 \cdot n = 0$ 与 $S(m)\cdot n = m\cdot n + n$。都对 $n$ 归纳，零次直接成立。又 $m\cdot1=m\cdot0+m=0+m=m$。后继步中前式只多加零，后式由 ③④ 得 $S(m)S(n)=(mn+n)+S(m)=(mn+m)+S(n)=mS(n)+S(n)$。再对 $n$ 归纳得乘法交换律：零次用前式，后继步由后式得 $mS(n)=mn+m=nm+m=S(n)m$。

分配律与乘法结合律依次对 $k$ 归纳，零次分别化为 $mn=mn$ 和 $0=0$。分配律的后继步是 $m(n+S(k))=m(n+k)+m=(mn+mk)+m=mn+mS(k)$，另一侧由交换律得出。结合律的后继步是 $(mn)S(k)=(mn)k+mn=m(nk)+mn=m(nk+n)=m(nS(k))$。

> 续见 proofs/imp.nat-arith-laws.3.md
