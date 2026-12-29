# 由伴随恒等式检验保内积与可逆性
`imp.fa-unitary-criteria` · 推出 · strong 边 · 根 `../`

`def.unitary-operator` 酉算子 + `thm.adjoint-hilbert` Hilbert 空间上伴随的存在与范数 → `prop.unitary-criteria` 酉算子的等价判据

两侧乘积均为恒等算子恰好表示 $u^*$ 是 $u$ 的逆，此时 $u$ 满射且 $\langle ux,uy\rangle=\langle x,u^*uy\rangle=\langle x,y\rangle$。反之若保内积，由同一等式及内积非退化得 $u^*u=I$。若还满射，将任意 $z$ 写成 $uy$，则 $uu^*z=uu^*uy=uy=z$。
