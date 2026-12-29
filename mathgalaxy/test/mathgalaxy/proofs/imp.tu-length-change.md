# 逐分量用链式法则后作单调换元
`imp.tu-length-change` · 推出 · strong 边 · 根 `../`

`def.arc-length` 弧长 + `thm.derivative-rules` 求导法则 + `prop.integration-substitution` 换元积分 → `prop.arc-length-reparametrization` 弧长的换参不变性

逐分量用链式法则，新速度的模为 $\|\gamma'(h(t))\|\,|h'(t)|$。若 $h$ 不减则 $|h'|=h'$，换元后得到从 $h(c)$ 到 $h(d)$ 的速度模积分。若 $h$ 不增则 $|h'|=-h'$，换元后得到从 $h(d)$ 到 $h(c)$ 的积分。因此恰得 $\gamma$ 在子区间 $h([c,d])$ 上的弧长，满射时即为全长。若 $h$ 为常值，则 $h'=0$，左端为零，右端是单点子区间上的弧长，按约定也为零。
