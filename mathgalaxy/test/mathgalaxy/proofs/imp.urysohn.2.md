# 用二进有理数逐层插入开集
`imp.urysohn` · 推出 · strong 边 · 根 `../`

`prop.normal-shrink` 正规空间的邻域收缩判据 + `def.normal-space` 正规空间 + `def.t1-space` T1 空间 + `prop.continuity-subbasis` 连续性的基与子基判据 + `thm.wellordering` 良序定理 → `lem.urysohn` Урысон 引理

令 $f(x)=\inf(\{s:x\in U_s\}\cup\{1\})$，其中 $s$ 取遍 $[0,1]$ 内的二进有理数。因 $A\subseteq U_0$，$f$ 在 $A$ 上为零。因 $B$ 与每个 $U_s\subseteq U_1$ 不交，$f$ 在 $B$ 上为一。

对 $0<a\le1$ 有 $\{f<a\}=\bigcup_{s<a}U_s$，对 $0\le a<1$ 有 $\{f>a\}=\bigcup_{s>a}(X\setminus\overline{U_s})$。后式中若 $f(x)>a$，取二进有理数 $a<s<t<f(x)$，则 $x\notin U_t$，故 $x\notin\overline{U_s}$。反之若 $s>a$ 且 $x\notin\overline{U_s}$，则下标不超过 $s$ 的开集均不含 $x$，故 $f(x)\ge s>a$。所以这两类集合都开。射线 $[0,a)$ 与 $(a,1]$ 构成 $[0,1]$ 拓扑的子基，由 `prop.continuity-subbasis`，$f$ 连续。

> 续见 proofs/imp.urysohn.3.md
