import os
d=os.path.dirname(os.path.abspath(__file__))
r=lambda f:open(os.path.join(d,f)).read()
html=r('head.html')+'\n<script>\n{\n'+r('data1.js')+'\n'+r('why.js')+'\n'+r('data2.js')+'\n'+r('data3.js')+'\n'+r('data4.js')+'\n'+r('data5.js')+'\n'+r('data6.js')+'\n'+r('data7.js')+'\n'+r('data8.js')+'\n'+r('data9.js')+'\n'+r('app.js')+'\n'+r('sync.js')+'\n'+r('tools.js')+'\n'+r('tools2.js')+'\n'+r('tools3.js')+'\n'+r('tools4.js')+'\n'+r('tools5.js')+'\n'+r('summary.js')+'\n'+r('lessons.js')+'\n'+r('lessons2.js')+'\n'+r('lessons3.js')+'\n'+r('lessons4.js')+'\n'+r('lessons5.js')+'\n'+r('lessons6.js')+'\n'+r('vaudio.js')+'\n'+r('video.js')+'\n'+r('vdata1.js')+'\n'+r('vdata2.js')+'\n'+r('vdata3.js')+'\n'+r('vdata4.js')+'\n'+r('vdata5.js')+'\n'+r('vdata6.js')+'\n'+r('vdata7.js')+'\n'+r('vdata8.js')+'\n'+r('boss_data.js')+'\n'+r('boss_sim.js')+'\n'+r('boss_tasks.js')+'\n'+r('boss_trade.js')+'\n'+r('boss_comp.js')+'\n'+r('boss_plus.js')+'\n'+r('boss_ui.js')+'\n'+r('boss_more.js')+'\n'+r('boss_reg.js')+'\n'+r('boss_fun.js')+'\n'+r('boss_art.js')+'\n'+r('paper2.js')+'\n'+r('init.js')+'\n}\n</script>\n</body>\n</html>\n'
open(os.path.join(d,'..','index.html'),'w').write(html)
print(len(html))
