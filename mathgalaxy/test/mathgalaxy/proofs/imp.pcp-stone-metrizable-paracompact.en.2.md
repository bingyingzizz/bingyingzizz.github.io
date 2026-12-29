# imp.pcp-stone-metrizable-paracompact · implication · draft translation

Choose a compatible metric $d$. By `prop.metric-ball-basis`, open balls around each point with radii $1/n$ give a countable local base, and distinct points have disjoint open neighborhoods, so the space is first-countable and Hausdorff. By `thm.metric-paracompact`, every open cover admits a locally finite open refinement. Compatibility ensures that these open sets and neighborhoods are precisely those of the original topology, so the original space is paracompact. Finally apply `thm.paracompact-hausdorff-normal` to obtain normality. Singletons are closed, so the closed-set separation condition in normality also separates a point from a closed set, giving regularity.

[Chinese original](./imp.pcp-stone-metrizable-paracompact.md)
