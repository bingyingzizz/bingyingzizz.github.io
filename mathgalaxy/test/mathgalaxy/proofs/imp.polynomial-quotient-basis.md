# 用唯一余式确定每个陪集的坐标
`imp.polynomial-quotient-basis` · 推出 · strong 边 · 根 `../`

`thm.division-algorithm` 带余除法 + `prop.quotient-ring-construction` 商环的运算与自然投影 → `prop.polynomial-quotient-basis` 多项式商环的余式基

商映射保持加法和乘法。由带余除法，每个 $g$ 唯一写成 $qf+r$，其中 $r=0$ 或 $\deg r<d$。加上 $f$ 的任意倍数只改商，不改余式。因此同一个陪集恰有一个这样的代表。

常数的余式是自身，故不同常数的像不同。用常数乘法作为数乘，余式的系数正是陪集在所列向量下的唯一坐标，所以它们构成基。把 $f$ 送入商环时 $x$ 变为 $\alpha$，而 $f$ 本身的像为零，故 $f(\alpha)=0$。

> 模去次数为 $d$ 的多项式后，每个陪集有唯一低于 $d$ 次的代表，这给出一组由幂组成的基；不可约性不是条件。
