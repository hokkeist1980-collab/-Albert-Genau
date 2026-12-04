import { StatusBar } from 'expo-status-bar';
import React, { useMemo, useState } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Image } from 'expo-image';
import { guides, Guide, Step } from './src/data/guides';
import { palette } from './src/theme/colors';

type Tab = 'systems' | 'overview' | 'steps' | 'safety';

export default function App() {
  const [tab, setTab] = useState<Tab>('systems');
  const [guideId, setGuideId] = useState(guides[0].id);
  const [stepId, setStepId] = useState(guides[0].steps[0].id);
  const guide = useMemo(() => guides.find(g => g.id === guideId) ?? guides[0], [guideId]);
  const step = useMemo(() => guide.steps.find(s => s.id === stepId) ?? guide.steps[0], [guide, stepId]);

  const selectGuide = (g: Guide) => { setGuideId(g.id); setStepId(g.steps[0].id); setTab('overview'); };

  return (
    <SafeAreaView style={s.root}>
      <StatusBar style="dark" />
      <View style={s.header}>
        <Text style={s.brand}>ALBERT GENAU</Text>
        <Text style={s.h1}>Монтажные инструкции</Text>
        <Text style={s.sub}>Понятно монтажнику и заказчику. Можно добавлять новые системы.</Text>
      </View>

      {tab === 'systems' && (
        <ScrollView contentContainerStyle={s.page}>
          <Text style={s.sectionTitle}>Системы</Text>
          {guides.map(g => (
            <TouchableOpacity key={g.id} style={s.sysCard} onPress={() => selectGuide(g)} activeOpacity={0.85}>
              <Image source={g.cover} style={s.sysCover} contentFit="cover" />
              <View style={{ flex: 1 }}>
                <Text style={s.sysBrand}>{g.brand}</Text>
                <Text style={s.sysName}>{g.system}</Text>
                <Text style={s.sysSub}>{g.subtitle}</Text>
                <View style={s.tags}>{g.tags.map(t => <View key={t} style={s.tag}><Text style={s.tagT}>{t}</Text></View>)}</View>
              </View>
            </TouchableOpacity>
          ))}
          <View style={s.addCard}>
            <Text style={s.addIcon}>＋</Text>
            <View style={{flex:1}}>
              <Text style={s.addTitle}>Скоро здесь будут другие системы</Text>
              <Text style={s.addText}>Структура приложения уже готова: новая система добавляется как новый блок данных и набор иллюстраций.</Text>
            </View>
          </View>
        </ScrollView>
      )}

      {tab === 'overview' && (
        <ScrollView contentContainerStyle={s.page}>
          <Text style={s.kicker}>{guide.brand} · {guide.system}</Text>
          <Text style={s.sectionTitle}>Обзор</Text>
          <Image source={guide.cover} style={s.hero} contentFit="cover" />
          <View style={s.grid}>
            {guide.overview.map(o => (
              <View key={o.title} style={s.infoCard}>
                <Text style={s.infoIcon}>{o.icon}</Text>
                <Text style={s.infoTitle}>{o.title}</Text>
                <Text style={s.infoText}>{o.text}</Text>
              </View>
            ))}
          </View>
          <Text style={s.blockTitle}>Инструменты</Text>
          <View style={s.card}>{guide.tools.map(t => <Bullet key={t} text={t} color={palette.green} />)}</View>
          <Text style={s.blockTitle}>Комплектация / узлы</Text>
          <View style={s.card}>{guide.parts.map(t => <Bullet key={t} text={t} color={palette.blue} />)}</View>
          <TouchableOpacity style={s.cta} onPress={() => setTab('steps')}><Text style={s.ctaT}>Начать монтаж →</Text></TouchableOpacity>
        </ScrollView>
      )}

      {tab === 'steps' && (
        <ScrollView contentContainerStyle={s.page}>
          <Text style={s.kicker}>{guide.system} · ALL GLASS</Text>
          <Text style={s.sectionTitle}>Шаги монтажа</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{marginBottom:12}}>
            {guide.steps.map((st, i) => (
              <TouchableOpacity key={st.id} onPress={() => setStepId(st.id)} style={[s.stepPill, st.id===step.id && s.stepPillOn]}>
                <Text style={[s.stepPillT, st.id===step.id && s.stepPillTOn]}>{i+1}. {st.title}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
          <StepCard step={step} index={guide.steps.findIndex(x=>x.id===step.id)} total={guide.steps.length} />
          <View style={s.navRow}>
            <TouchableOpacity style={[s.navBtn, guide.steps.findIndex(x=>x.id===step.id)===0 && s.navBtnOff]} disabled={guide.steps.findIndex(x=>x.id===step.id)===0}
              onPress={() => { const i=guide.steps.findIndex(x=>x.id===step.id); if(i>0) setStepId(guide.steps[i-1].id); }}>
              <Text style={s.navBtnT}>← Назад</Text></TouchableOpacity>
            <TouchableOpacity style={[s.navBtn, s.navBtnPri, guide.steps.findIndex(x=>x.id===step.id)===guide.steps.length-1 && s.navBtnOff]} disabled={guide.steps.findIndex(x=>x.id===step.id)===guide.steps.length-1}
              onPress={() => { const i=guide.steps.findIndex(x=>x.id===step.id); if(i<guide.steps.length-1) setStepId(guide.steps[i+1].id); }}>
              <Text style={[s.navBtnT, {color:'#fff'}]}>Дальше →</Text></TouchableOpacity>
          </View>
        </ScrollView>
      )}

      {tab === 'safety' && (
        <ScrollView contentContainerStyle={s.page}>
          <Text style={s.sectionTitle}>Безопасность и контроль</Text>
          <Image source={require('./assets/guide/slidernext/illus-safety.jpg')} style={s.hero} contentFit="cover" />
          <View style={[s.card, {backgroundColor: palette.redSoft, borderColor:'#F2D4D1'}]}>
            <Text style={s.warnTitle}>⚠️ Безопасность прежде всего</Text>
            {guide.safety.map(t => <Bullet key={t} text={t} color={palette.red} />)}
          </View>
          <Text style={s.blockTitle}>Частые ошибки</Text>
          {guide.steps.flatMap(st => st.mistakes.map(m => ({m, step: st.title}))).slice(0,8).map((x, i) => (
            <View key={i} style={s.mistake}><Text style={s.mistakeStep}>{x.step}</Text><Text style={s.mistakeT}>• {x.m}</Text></View>
          ))}
          <Text style={s.blockTitle}>Финальная приёмка</Text>
          <View style={s.card}>
            {['Панели ходят плавно, без рывков','Замки закрываются без удара','Стекла в одной линии, зазоры ровные','Дренажные отверстия открыты','Силикон аккуратный, крепёж затянут','Осколков/стружки в треках нет'].map(t => <Bullet key={t} text={t} color={palette.green} />)}
          </View>
        </ScrollView>
      )}

      <View style={s.tabs}>
        {([
          ['systems','☰','Системы'],
          ['overview','◻','Обзор'],
          ['steps','🛠','Монтаж'],
          ['safety','⚠','Важно'],
        ] as [Tab,string,string][]).map(([k,icon,label]) => (
          <TouchableOpacity key={k} style={s.tab} onPress={() => setTab(k)}>
            <Text style={[s.tabIcon, tab===k && s.tabIconOn]}>{icon}</Text>
            <Text style={[s.tabT, tab===k && s.tabTOn]}>{label}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
}

function Bullet({text, color}:{text:string;color:string}) {
  return <View style={s.bulletRow}><View style={[s.dot,{backgroundColor:color}]} /><Text style={s.bulletT}>{text}</Text></View>;
}

function StepCard({step, index, total}:{step:Step; index:number; total:number}) {
  return (
    <View style={s.stepCard}>
      {step.image ? <Image source={step.image} style={s.stepImg} contentFit="cover" /> : null}
      <View style={s.stepBody}>
        <View style={s.stepMeta}><Text style={s.stepNum}>ШАГ {index+1} / {total}</Text></View>
        <Text style={s.stepTitle}>{step.title}</Text>
        <Text style={s.stepSummary}>{step.summary}</Text>
        <Text style={s.miniHead}>Что делать</Text>
        {step.details.map(d => <Bullet key={d} text={d} color={palette.blue} />)}
        <Text style={s.miniHead}>Проверка</Text>
        {step.checks.map(d => <Bullet key={d} text={d} color={palette.green} />)}
        <Text style={s.miniHead}>Частые ошибки</Text>
        {step.mistakes.map(d => <Bullet key={d} text={d} color={palette.amber} />)}
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  root:{flex:1, backgroundColor:palette.bg},
  header:{paddingHorizontal:20, paddingTop:10, paddingBottom:10, backgroundColor:palette.bg},
  brand:{color:palette.green, fontWeight:'800', fontSize:12, letterSpacing:1.5},
  h1:{fontSize:28, fontWeight:'800', color:palette.ink, marginTop:2},
  sub:{color:palette.muted, marginTop:4, fontSize:13, lineHeight:18},
  page:{padding:16, paddingBottom:32},
  sectionTitle:{fontSize:22, fontWeight:'800', color:palette.ink, marginBottom:12},
  kicker:{color:palette.muted, fontWeight:'700', fontSize:12, marginBottom:4, textTransform:'uppercase'},
  sysCard:{backgroundColor:palette.card, borderRadius:18, overflow:'hidden', marginBottom:14, borderWidth:1, borderColor:palette.line},
  sysCover:{width:'100%', height:180, backgroundColor:'#ddd'},
  sysBrand:{color:palette.green, fontWeight:'700', fontSize:12, marginTop:12, marginHorizontal:14},
  sysName:{fontSize:24, fontWeight:'800', color:palette.ink, marginHorizontal:14, marginTop:2},
  sysSub:{color:palette.muted, marginHorizontal:14, marginTop:4, marginBottom:10, lineHeight:19},
  tags:{flexDirection:'row', flexWrap:'wrap', gap:8, paddingHorizontal:14, paddingBottom:14},
  tag:{backgroundColor:palette.greenSoft, paddingHorizontal:10, paddingVertical:6, borderRadius:999},
  tagT:{color:palette.green, fontSize:12, fontWeight:'700'},
  addCard:{flexDirection:'row', gap:12, padding:16, borderRadius:16, borderWidth:1, borderColor:palette.line, borderStyle:'dashed', backgroundColor:'#FAFCF9', alignItems:'center'},
  addIcon:{fontSize:28, color:palette.muted},
  addTitle:{fontWeight:'700', color:palette.ink, fontSize:15},
  addText:{color:palette.muted, marginTop:4, lineHeight:18},
  hero:{width:'100%', height:200, borderRadius:16, marginBottom:14, backgroundColor:'#ddd'},
  grid:{flexDirection:'row', flexWrap:'wrap', gap:10},
  infoCard:{width:'48%', backgroundColor:palette.card, borderRadius:14, padding:12, borderWidth:1, borderColor:palette.line, minWidth:150, flexGrow:1},
  infoIcon:{fontSize:22, marginBottom:6},
  infoTitle:{fontWeight:'800', color:palette.ink, marginBottom:4},
  infoText:{color:palette.muted, fontSize:13, lineHeight:18},
  blockTitle:{fontSize:18, fontWeight:'800', color:palette.ink, marginTop:18, marginBottom:10},
  card:{backgroundColor:palette.card, borderRadius:16, padding:14, borderWidth:1, borderColor:palette.line},
  bulletRow:{flexDirection:'row', gap:10, marginBottom:8, alignItems:'flex-start'},
  dot:{width:8, height:8, borderRadius:4, marginTop:6},
  bulletT:{flex:1, color:palette.ink, lineHeight:20, fontSize:14},
  cta:{marginTop:18, backgroundColor:palette.green, padding:16, borderRadius:14, alignItems:'center'},
  ctaT:{color:'#fff', fontWeight:'800', fontSize:16},
  stepPill:{paddingHorizontal:12, paddingVertical:10, borderRadius:999, backgroundColor:'#ECEFEC', marginRight:8, borderWidth:1, borderColor:palette.line},
  stepPillOn:{backgroundColor:palette.green, borderColor:palette.green},
  stepPillT:{color:palette.muted, fontWeight:'700', fontSize:12},
  stepPillTOn:{color:'#fff'},
  stepCard:{backgroundColor:palette.card, borderRadius:18, overflow:'hidden', borderWidth:1, borderColor:palette.line},
  stepImg:{width:'100%', height:240, backgroundColor:'#e6e6e6'},
  stepBody:{padding:16},
  stepMeta:{flexDirection:'row', justifyContent:'space-between', marginBottom:8},
  stepNum:{color:palette.green, fontWeight:'800', fontSize:12},
  stepTitle:{fontSize:24, fontWeight:'800', color:palette.ink},
  stepSummary:{color:palette.muted, marginTop:6, lineHeight:20, fontSize:15},
  miniHead:{marginTop:14, marginBottom:8, fontWeight:'800', color:palette.ink, fontSize:15},
  navRow:{flexDirection:'row', gap:10, marginTop:14},
  navBtn:{flex:1, padding:14, borderRadius:12, borderWidth:1, borderColor:palette.line, alignItems:'center', backgroundColor:'#fff'},
  navBtnPri:{backgroundColor:palette.green, borderColor:palette.green},
  navBtnOff:{opacity:0.4},
  navBtnT:{fontWeight:'800', color:palette.ink},
  warnTitle:{fontWeight:'800', color:palette.red, fontSize:16, marginBottom:10},
  mistake:{backgroundColor:palette.amberSoft, padding:12, borderRadius:12, marginBottom:8, borderWidth:1, borderColor:'#F2E3BF'},
  mistakeStep:{fontSize:11, fontWeight:'800', color:'#8A5A00', marginBottom:2},
  mistakeT:{color:'#5C420A', lineHeight:19},
  tabs:{flexDirection:'row', borderTopWidth:1, borderTopColor:palette.line, backgroundColor:'#fff', paddingBottom:6, paddingTop:8},
  tab:{flex:1, alignItems:'center', paddingVertical:6},
  tabIcon:{fontSize:18, color:palette.muted},
  tabIconOn:{color:palette.green},
  tabT:{fontSize:11, color:palette.muted, marginTop:2, fontWeight:'600'},
  tabTOn:{color:palette.green, fontWeight:'800'},
});
