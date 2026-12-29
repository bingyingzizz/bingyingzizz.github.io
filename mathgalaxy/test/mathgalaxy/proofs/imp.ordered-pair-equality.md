# 用配对公理构造有序对，再恢复两个分量
`imp.ordered-pair-equality` · 推出 · strong 边 · 根 `../`

`def.pair` 有序对 + `ax.pair` 配对公理 + `ax.ext` 外延公理 → `prop.ordered-pair-equality` 有序对相等判据

**存在与唯一。** 由 `ax.pair` 分别得到 $\{a,a\}=\{a\}$ 和 $\{a,b\}$，再配对得 $\{\{a\},\{a,b\}\}$。由外延公理，每次配对的结果都唯一确定。

**相等的判据。** 若 $a=c$ 且 $b=d$，代入定义即得两个有序对相等。反之设 $(a,b)=(c,d)$。左边的成员 $\{a\}$ 和 $\{a,b\}$ 都含 $a$，故右边的成员 $\{c\}$ 也含 $a$，从而 $a=c$。

于是 $\{\{a\},\{a,b\}\}=\{\{a\},\{a,d\}\}$。左边所有成员的元素恰为 $a,b$，右边所有成员的元素恰为 $a,d$，所以 $b\in\{a,d\}$ 且 $d\in\{a,b\}$。若 $b\ne a$，由前者得 $b=d$。若 $b=a$，由后者得 $d=a=b$。

> 续见 proofs/imp.ordered-pair-equality.2.md
